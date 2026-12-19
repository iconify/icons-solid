import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdiqwlbrr.css';
import '../../css/s/s7jua8bsm.css';
import '../../css/u/udjhb54sj.css';
import '../../css/i/ibd_o3bik.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sdiqwlbrr"/><path class="s7jua8bsm"/><path class="udjhb54sj"/><path class="ibd_o3bik"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-programing-twotone"} {...others} />);
}

export default Component;
