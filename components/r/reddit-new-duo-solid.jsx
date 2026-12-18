import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kko39l_cl.css';
import '../../css/s/s39lsfi6a.css';
import '../../css/f/f1c3seb2w.css';
import '../../css/x/xw6bkbcwv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kko39l_cl"/><path class="s39lsfi6a"/><path class="f1c3seb2w"/><path class="xw6bkbcwv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:reddit-new-duo-solid"} {...others} />);
}

export default Component;
