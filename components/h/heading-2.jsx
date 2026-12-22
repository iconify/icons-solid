import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g4dq8x44y.css';
import '../../css/y/ykb0c6b_m.css';
import '../../css/y/yyebfgbch.css';
import '../../css/w/wujpvubkf.css';
import '../../css/f/fzfk2bcta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="g4dq8x44y"/><path class="ykb0c6b_m"/><path class="yyebfgbch"/><path class="wujpvubkf"/><path class="fzfk2bcta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:heading-2"} {...others} />);
}

export default Component;
