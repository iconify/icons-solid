import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j15wkkbtj.css';
import '../../css/u/u8u2oywgs.css';
import '../../css/z/zbuci3brz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="j15wkkbtj"/><rect class="u8u2oywgs"/><rect class="zbuci3brz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:git-stash"} {...others} />);
}

export default Component;
