import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hzywp2bbn.css';
import '../../css/b/bqlb7gbdn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hzywp2bbn"/><path class="bqlb7gbdn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:envelope-contrast"} {...others} />);
}

export default Component;
