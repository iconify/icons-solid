import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c9-hb8b8y.css';
import '../../css/h/hnqe1ipvq.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="c9-hb8b8y"/><path clip-rule="evenodd" class="hnqe1ipvq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:train-duo-solid"} {...others} />);
}

export default Component;
