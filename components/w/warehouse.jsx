import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/is42sibxz.css';
import '../../css/x/xxv79d17d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="is42sibxz"/><path class="xxv79d17d"/><line x1="7" x2="17" y1="14" y2="14"/><line x1="7" x2="17" y1="17.5" y2="17.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:warehouse"} {...others} />);
}

export default Component;
