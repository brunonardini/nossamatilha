import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import logo from '@/assets/brand/logo-nossa-matilha.webp';
import bacon from '@/assets/illustrations/not-found/bacon-retrieving.webp';
import { ButtonLink } from '@/components/ui/button';
import { ChevronRightIcon } from '@/components/ui/icons';

export const metadata: Metadata = {
  title: 'Página não encontrada | Nossa Matilha',
  description:
    'O Bacon não encontrou essa página, mas trouxe o caminho de volta para a Nossa Matilha.',
};

/** Branded 404 page with Bacon retrieving the way back to the home page. */
export default function NotFound(): ReactNode {
  return (
    <div className="tone-light flex min-h-svh flex-col bg-surface">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:mx-4 focus:my-2 focus:self-start focus:px-4 focus:py-3 focus:font-heading focus:font-bold"
      >
        Pular para o conteúdo
      </a>
      <header className="px-4 sm:px-8">
        <div className="mx-auto flex min-h-20 max-w-page items-center justify-between gap-4 border-b border-forest/15 py-4 lg:min-h-24">
          <Link href="/" className="shrink-0">
            <Image
              src={logo}
              alt="Nossa Matilha"
              loading="eager"
              sizes="(min-width: 1024px) 144px, 124px"
              className="h-12 w-auto lg:h-14"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 font-heading text-body font-bold text-heading underline-offset-4 hover:underline"
          >
            <ChevronRightIcon className="size-5 shrink-0 rotate-180" />
            Voltar ao início
          </Link>
        </div>
      </header>

      <main
        id="conteudo"
        className="flex flex-1 items-center px-4 py-10 sm:px-8 sm:py-16"
      >
        <div className="mx-auto grid w-full max-w-page items-center gap-x-10 gap-y-6 text-center lg:grid-cols-2 lg:text-left">
          <div className="lg:col-start-2 lg:self-end">
            <p className="inline-block rounded-full border-2 border-current px-4 py-1.5 font-heading text-body font-semibold text-accent">
              404 · Página não encontrada
            </p>
            <h1 className="mt-6 font-display text-display font-black text-heading text-balance">
              Essa eu não achei. Mas trouxe o caminho de volta!
            </h1>
          </div>

          <div className="relative isolate mx-auto w-full max-w-sm lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-6 -z-10 -rotate-6 rounded-blob bg-cream-light"
            />
            <Image
              src={bacon}
              alt="Bacon, nosso labrador caramelo, trazendo na boca uma página com o desenho de uma casinha."
              loading="eager"
              sizes="(min-width: 1280px) 556px, (min-width: 1024px) 45vw, (min-width: 416px) 384px, calc(100vw - 32px)"
              className="h-auto w-full"
            />
          </div>

          <div className="lg:col-start-2 lg:self-start">
            <p className="text-lead text-fg">
              Sou retriever: buscar é comigo.
              <br />
              Vamos voltar para a página inicial?
            </p>
            <ButtonLink
              href="/"
              className="mt-8 max-w-full"
              icon={<ChevronRightIcon className="size-5" />}
            >
              Bacon, me leva para o início
            </ButtonLink>
          </div>
        </div>
      </main>

      <footer className="px-4 sm:px-8">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-center gap-x-6 border-t border-forest/15 py-4 font-heading text-body text-heading">
          <span>Nossa Matilha</span>
          <Link
            href="/politica-de-privacidade"
            className="inline-flex min-h-12 items-center underline-offset-4 hover:underline"
          >
            Política de Privacidade
          </Link>
        </div>
      </footer>
    </div>
  );
}
