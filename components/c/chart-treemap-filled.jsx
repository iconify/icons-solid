import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/umw-7e67x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="umw-7e67x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:chart-treemap-filled"} {...others} />);
}

export default Component;
