import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmiqs7bdv.css';
import '../../css/y/yotb8jb-c.css';
import '../../css/c/c-k-utkpz.css';
import '../../css/t/tumdb4d2f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zmiqs7bdv"/><path class="yotb8jb-c"/><path class="c-k-utkpz"/><path class="tumdb4d2f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:maximize-2"} {...others} />);
}

export default Component;
