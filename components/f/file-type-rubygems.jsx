import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":32,"height":32};
const content = `<style>.f30of9brz {
  fill: var(--svg-color--f74c27, #f74c27);
}

.h3dpybcub {
  d: path("M16 2L3.79 9v14L16 30l12.21-7V9zm9.88 19.66L16 27.36l-9.88-5.7V10.31L16 4.6l9.88 5.7z");
}

.my46d5e6r {
  d: path("m11.12 11.22l-.02-.01l-3.45 3.45l8.38 8.37l3.45-3.44l4.94-4.93l-3.46-3.45v-.02H11.1");
}
</style><g class="f30of9brz"><path class="my46d5e6r"/><path class="h3dpybcub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vscode-icons:file-type-rubygems"} {...others} />);
}

export default Component;
