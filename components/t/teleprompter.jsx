import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ysp5zk7hz.css';
import '../../css/c/czh4xgb4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ysp5zk7hz"/><path class="czh4xgb4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:teleprompter"} {...others} />);
}

export default Component;
