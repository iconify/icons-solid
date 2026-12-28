import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qbpoasb9y.css';
import '../../css/k/kwmrxq9lj.css';
import '../../css/g/gu3aosblj.css';
import '../../css/j/jxfyzna0w.css';
import '../../css/a/alsajlb1z.css';
import '../../css/r/rht2lxb8i.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="qbpoasb9y"/><path class="kwmrxq9lj"/><path class="gu3aosblj"/><g transform="translate(-80)scale(.06667)" class="jxfyzna0w"><path id="SVGlvKftc1g" class="alsajlb1z"/><path class="rht2lxb8i"/><use href="#SVGlvKftc1g" transform="matrix(-1 0 0 1 7200 0)"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:er-4x3"} {...others} />);
}

export default Component;
