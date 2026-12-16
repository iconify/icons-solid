import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zue28wj4a.css';
import '../../css/i/i6402_bbv.css';
import '../../css/i/i62jmbccv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k zue28wj4a"/><path class="i6402_bbv wm-k"/><path class="i62jmbccv wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:hand-grab"} {...others} />);
}

export default Component;
