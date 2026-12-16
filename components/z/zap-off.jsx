import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vfsyfqz8h.css';
import '../../css/z/zkcm6ybph.css';
import '../../css/n/nqsd4gbby.css';
import '../../css/d/dlh8ambyq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="vfsyfqz8h wm-shadow"/><path class="wm-shadow zkcm6ybph"/><path class="nqsd4gbby"/><path class="dlh8ambyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:zap-off"} {...others} />);
}

export default Component;
