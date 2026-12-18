import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hzywp2bbn.css';
import '../../css/e/egk5eo9fd.css';
import '../../css/v/v6oy_kb6c.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="hzywp2bbn"/><path class="egk5eo9fd"/><path class="v6oy_kb6c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:youtube-contrast"} {...others} />);
}

export default Component;
