import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zr9vd4-ii.css';
import '../../css/x/x_7corstf.css';
import '../../css/t/t1cyzt_1v.css';
import '../../css/w/w30ggbbew.css';
import '../../css/v/vpyrdrbpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zr9vd4-ii"><path class="x_7corstf"/><path class="t1cyzt_1v"/></g><path class="w30ggbbew"/><path class="vpyrdrbpb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:paint-brush-contrast"} {...others} />);
}

export default Component;
