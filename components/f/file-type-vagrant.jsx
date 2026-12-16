import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":32,"height":32};
const content = `<style>.swgwjrbrn {
  fill: var(--svg-color--1868f2, #1868f2);
  d: path("M2 3.12h9.33v6.8l9.34 18.96h-9.34L2 9.92zm18.67 6.8v-6.8H30v6.8l-8.54 17.34l-4.67-9.48z");
}
</style><path class="swgwjrbrn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vscode-icons:file-type-vagrant"} {...others} />);
}

export default Component;
