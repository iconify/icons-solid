import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vs49ztb7h.css';
import '../../css/b/b81i50bei.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="vs49ztb7h"/><path class="b81i50bei"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:purse-bag-contrast"} {...others} />);
}

export default Component;
