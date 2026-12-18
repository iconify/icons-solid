import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/ao6ff-bwq.css';
import '../../css/i/i2vl4pb5z.css';
import '../../css/i/idfgftb5x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ao6ff-bwq"/><path clip-rule="evenodd" class="i2vl4pb5z"/><path clip-rule="evenodd" class="idfgftb5x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:refresh-duo-solid"} {...others} />);
}

export default Component;
