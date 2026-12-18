import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zirun2l6k.css';
import '../../css/y/yas3cjbhw.css';
import '../../css/k/ky97xbx_w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zirun2l6k"/><path class="yas3cjbhw"/><path class="ky97xbx_w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:tv-duo-solid"} {...others} />);
}

export default Component;
