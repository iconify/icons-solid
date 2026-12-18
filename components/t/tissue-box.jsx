import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qqs1zo_ox.css';
import '../../css/x/xt9bjevin.css';
import '../../css/a/a1ftk8bon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qqs1zo_ox"/><path class="xt9bjevin"/><path class="a1ftk8bon"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tissue-box"} {...others} />);
}

export default Component;
