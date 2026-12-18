import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ojug67ujn.css';
import '../../css/p/p_qjmwbld.css';
import '../../css/h/hzf89_bbn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ojug67ujn"/><path class="p_qjmwbld"/><path clip-rule="evenodd" class="hzf89_bbn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:alarm-solid"} {...others} />);
}

export default Component;
