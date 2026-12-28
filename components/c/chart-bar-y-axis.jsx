import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y7jh4nblp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="y7jh4nblp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:chart-bar-y-axis"} {...others} />);
}

export default Component;
