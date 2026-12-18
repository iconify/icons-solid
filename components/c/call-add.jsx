import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ia8-hnlkc.css';
import '../../css/r/rxi7iwbfw.css';
import '../../css/n/n97d7xeyd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ia8-hnlkc"/><path class="rxi7iwbfw"/><path class="n97d7xeyd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:call-add"} {...others} />);
}

export default Component;
