import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b2s5w7bvz.css';
import '../../css/c/crbu12buk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="b2s5w7bvz"/><line x1="12" x2="12" y1="2.75" y2="6"/><line x1="5.37" x2="18.63" y1="10" y2="10"/><line x1="4.5" x2="19.5" y1="13.5" y2="13.5"/><line x1="5.37" x2="18.63" y1="17" y2="17"/><path class="crbu12buk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:disco-ball"} {...others} />);
}

export default Component;
