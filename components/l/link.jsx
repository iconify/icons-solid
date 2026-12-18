import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdv4y7y5k.css';
import '../../css/s/s7ciiozer.css';
import '../../css/t/tokx6ighc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sdv4y7y5k"/><path class="s7ciiozer"/><path class="tokx6ighc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:link"} {...others} />);
}

export default Component;
