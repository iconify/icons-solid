import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s063-uwug.css';
import '../../css/a/ald_0__xv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s063-uwug"/><path class="ald_0__xv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:file-02-duo-solid"} {...others} />);
}

export default Component;
