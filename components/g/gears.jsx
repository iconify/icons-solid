import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ioz5ohwaj.css';
import '../../css/f/f6vzlwb3m.css';
import '../../css/b/buj3hz-6e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ioz5ohwaj"/><circle class="f6vzlwb3m"/><circle class="buj3hz-6e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gears"} {...others} />);
}

export default Component;
