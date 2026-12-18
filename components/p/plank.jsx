import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hnv9gbb9i.css';
import '../../css/x/x8gwvd7nj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="hnv9gbb9i"/><path class="x8gwvd7nj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:plank"} {...others} />);
}

export default Component;
