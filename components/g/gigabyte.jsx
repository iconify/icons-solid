import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qv-252xuj.css';
import '../../css/s/svn45eblh.css';

const viewBox = {"width":1914,"height":1621};
const content = `<g class="ft5dv1b6b"><path class="qv-252xuj"/><path class="svn45eblh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:gigabyte"} {...others} />);
}

export default Component;
