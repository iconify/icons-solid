import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mq8dv7bia.css';
import '../../css/x/xcgxl5ujd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mq8dv7bia"/><line x1="8" x2="16" y1="3.5" y2="3.5"/><line x1="6.6" x2="17.4" y1="14" y2="14"/><circle class="xcgxl5ujd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flask"} {...others} />);
}

export default Component;
