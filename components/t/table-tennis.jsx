import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nle5sdbwf.css';
import '../../css/p/pm72gg10y.css';
import '../../css/y/y-md64m4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="nle5sdbwf"/><path class="pm72gg10y"/><circle class="y-md64m4m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-tennis"} {...others} />);
}

export default Component;
