import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/a/asgoi-_tf.css';
import '../../css/b/bhyyg-iry.css';
import '../../css/u/u-tsc95pc.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGYPJKXdgq" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="asgoi-_tf"/></mask></defs><g mask="url(#SVGYPJKXdgq)"><path class="bhyyg-iry"/></g><path class="u-tsc95pc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:cloud-download"} {...others} />);
}

export default Component;
