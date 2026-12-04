import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tke7wccjz.css';
import '../../css/j/jy3fpqbft.css';

const viewBox = {"width":162.4,"height":162.8,"left":-272.6,"top":-91.2};
const content = `<g class="ft5dv1b6b"><path class="tke7wccjz"/><path class="jy3fpqbft"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:coralogix-dark"} {...others} />);
}

export default Component;
