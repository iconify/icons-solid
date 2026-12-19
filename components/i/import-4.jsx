import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/umop0tbdx.css';
import '../../css/n/nkkfvfbmb.css';
import '../../css/t/thqu6wrlm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="umop0tbdx"/><path class="nkkfvfbmb"/><path class="thqu6wrlm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-4"} {...others} />);
}

export default Component;
