import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rml5m-dlt.css';
import '../../css/w/wlvwc4b4v.css';
import '../../css/b/bn8gyxbor.css';
import '../../css/w/w7-zfdcjj.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/o/opeta5ycj.css';
import '../../css/d/dtf73ibiv.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVG5e2thwaP"><path class="rml5m-dlt"/></clipPath></defs><path class="wlvwc4b4v"/><path class="bn8gyxbor"/><path class="w7-zfdcjj"/><g clip-path="url(#SVG5e2thwaP)" transform="translate(-245.5 -14.1)scale(1.046)" class="nv9qcacyl"><circle transform="translate(204.7 77)scale(.515)" class="opeta5ycj"/><path class="dtf73ibiv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:et-1x1"} {...others} />);
}

export default Component;
