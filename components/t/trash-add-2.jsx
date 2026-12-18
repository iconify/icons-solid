import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yh7x2732m.css';
import '../../css/l/llyia4bme.css';
import '../../css/c/cf6nwrrdg.css';
import '../../css/l/lrdd_4f8h.css';
import '../../css/x/xvymcybwt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="yh7x2732m"/><path class="llyia4bme"/><path class="cf6nwrrdg"/><path class="lrdd_4f8h"/><path class="xvymcybwt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:trash-add-2"} {...others} />);
}

export default Component;
