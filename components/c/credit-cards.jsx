import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/abukhrwmu.css';
import '../../css/x/xjwld138s.css';
import '../../css/u/u1x0p_boh.css';
import '../../css/p/pk9kgvgbs.css';
import '../../css/m/m5fgllh_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="abukhrwmu"/><path class="xjwld138s"/><path class="u1x0p_boh"/><path class="pk9kgvgbs"/><path class="m5fgllh_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:credit-cards"} {...others} />);
}

export default Component;
