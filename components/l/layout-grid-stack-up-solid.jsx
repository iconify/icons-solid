import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yp4v-9bzk.css';
import '../../css/c/cwkpmsbqw.css';
import '../../css/l/l1g6kdbxc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="yp4v-9bzk"/><path class="cwkpmsbqw"/><path class="l1g6kdbxc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layout-grid-stack-up-solid"} {...others} />);
}

export default Component;
