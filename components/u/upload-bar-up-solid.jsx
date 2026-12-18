import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wrcck2n3f.css';
import '../../css/t/tloh6rb2d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wrcck2n3f"/><path class="tloh6rb2d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:upload-bar-up-solid"} {...others} />);
}

export default Component;
