import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ef93dmbie.css';
import '../../css/c/cf9e4ucyv.css';
import '../../css/e/ekpdw-ouy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ef93dmbie"/><path class="cf9e4ucyv"/><circle class="ekpdw-ouy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wash-tub"} {...others} />);
}

export default Component;
