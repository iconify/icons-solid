import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wtgiyibhq.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/r/rbavx2ble.css';
import '../../css/j/jptjn7b-m.css';
import '../../css/k/kxzrh9bro.css';

const viewBox = {"width":640,"height":480};
const content = `<defs><clipPath id="SVGlzcB9Ikf"><path class="wtgiyibhq"/></clipPath></defs><g clip-path="url(#SVGlzcB9Ikf)" transform="translate(79.5 -32)" class="nv9qcacyl"><path class="rbavx2ble"/><path class="jptjn7b-m"/><path class="kxzrh9bro"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cg-4x3"} {...others} />);
}

export default Component;
