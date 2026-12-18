import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uqvgdgblf.css';
import '../../css/e/elqkzqbfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uqvgdgblf"/><line x1="12.5" x2="12.5" y1="3.5" y2="14.5"/><line x1="20" x2="4.5" y1="18.75" y2="18.75"/><path class="elqkzqbfh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-direction-rtl"} {...others} />);
}

export default Component;
