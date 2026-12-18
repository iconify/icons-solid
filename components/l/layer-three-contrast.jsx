import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dae7ifnrj.css';
import '../../css/b/bkn-7q-dd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dae7ifnrj"/><path class="bkn-7q-dd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:layer-three-contrast"} {...others} />);
}

export default Component;
