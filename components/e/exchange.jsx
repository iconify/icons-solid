import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ar7y4mr-t.css';
import '../../css/x/xcgdk77gf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="19.5" y1="8" y2="8"/><path class="ar7y4mr-t"/><line x1="20" x2="4.5" y1="16" y2="16"/><path class="xcgdk77gf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:exchange"} {...others} />);
}

export default Component;
