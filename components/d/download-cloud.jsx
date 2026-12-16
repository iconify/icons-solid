import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mfx1ci0kg.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mfx1ci0kg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:download-cloud"} {...others} />);
}

export default Component;
