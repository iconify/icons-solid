import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddv9cx5id.css';
import '../../css/l/lkhe0zbla.css';
import '../../css/v/v5yh7zb2h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ddv9cx5id"/><path clip-rule="evenodd" class="lkhe0zbla"/><path class="v5yh7zb2h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:ball-football-solid"} {...others} />);
}

export default Component;
