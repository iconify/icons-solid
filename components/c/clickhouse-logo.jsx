import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d1j6q30qk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d1j6q30qk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clickhouse-logo"} {...others} />);
}

export default Component;
