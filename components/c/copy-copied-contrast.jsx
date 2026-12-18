import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m4kib5dlv.css';
import '../../css/z/zccmtdbhd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m4kib5dlv"/><path class="zccmtdbhd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:copy-copied-contrast"} {...others} />);
}

export default Component;
