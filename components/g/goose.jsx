import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v02vmkbow.css';
import '../../css/d/dqrstqb4u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v02vmkbow"/><path class="dqrstqb4u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:goose"} {...others} />);
}

export default Component;
