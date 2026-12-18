import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/x_zjlfn6c.css';
import '../../css/q/qr002p49o.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="x_zjlfn6c"/><path clip-rule="evenodd" class="qr002p49o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:toggle-on-duo-solid"} {...others} />);
}

export default Component;
