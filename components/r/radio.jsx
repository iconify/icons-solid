import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2edam14p.css';
import '../../css/w/w2i4mmj3v.css';
import '../../css/l/luspx2bnf.css';
import '../../css/i/ir7e1gbat.css';
import '../../css/u/u5hu7yfka.css';
import '../../css/c/c6hrgubid.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o2edam14p"/><path class="w2i4mmj3v"/><path class="luspx2bnf"/><path class="ir7e1gbat"/><path class="u5hu7yfka"/><path class="c6hrgubid"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:radio"} {...others} />);
}

export default Component;
