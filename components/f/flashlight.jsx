import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y5nk4v5zj.css';
import '../../css/w/wfl097btd.css';
import '../../css/e/ezoni4bpi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y5nk4v5zj"/><path class="wfl097btd"/><path class="ezoni4bpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:flashlight"} {...others} />);
}

export default Component;
