import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/p/pt_0s3b1d.css';
import '../../css/c/c-m9r877m.css';
import '../../css/c/c5dj7kbpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cw36_6mco"/><line x1="8" x2="8" y1="20.5" y2="13.75"/><circle class="pt_0s3b1d"/><line x1="13" x2="13" y1="20.5" y2="8.75"/><circle class="c-m9r877m"/><line x1="18" x2="18" y1="20.5" y2="11.75"/><circle class="c5dj7kbpx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-lollipop"} {...others} />);
}

export default Component;
