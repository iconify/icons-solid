import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zuuqocc3a.css';
import '../../css/o/ok4x96brb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="zuuqocc3a"/><path clip-rule="evenodd" class="ok4x96brb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:moon-duo-solid"} {...others} />);
}

export default Component;
