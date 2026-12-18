import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ncdikuf1v.css';
import '../../css/q/qfh5hyi2v.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="ncdikuf1v"/><path class="qfh5hyi2v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:printer-duo-solid"} {...others} />);
}

export default Component;
