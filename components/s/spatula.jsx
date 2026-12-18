import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cmuv7up4e.css';
import '../../css/l/l7ieocqlv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cmuv7up4e"/><line x1="10.25" x2="10.25" y1="5.5" y2="8.25"/><line x1="13.75" x2="13.75" y1="5.5" y2="8.25"/><line x1="12" x2="12" y1="11" y2="14.5"/><rect class="l7ieocqlv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spatula"} {...others} />);
}

export default Component;
