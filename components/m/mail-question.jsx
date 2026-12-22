import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bkgoauhph.css';
import '../../css/b/b_4_liwkh.css';
import '../../css/g/g3-canbxw.css';
import '../../css/v/v-djfkbbl.css';
import '../../css/y/ymwfhubaz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="bkgoauhph"/><path class="b_4_liwkh"/><path class="g3-canbxw"/><path class="v-djfkbbl"/><path class="ymwfhubaz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:mail-question"} {...others} />);
}

export default Component;
