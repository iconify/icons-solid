import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/se-x178ei.css';
import '../../css/c/cya0-hbjh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="se-x178ei"/><path class="cya0-hbjh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:upload-up-contrast"} {...others} />);
}

export default Component;
